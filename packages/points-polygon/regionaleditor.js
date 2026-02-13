function round(num) {
	return Math.round(num * 10) / 10;
}

class RegionalEditorGizmo extends Editor.Gizmo {
	init() {
		// 初始化一些参数
	}

	onCreateMoveCallbacks() {
		// 创建 gizmo 操作回调

		// 申明一些局部变量
		let start_vertex;        // 按下鼠标时记录的位置
		let pressx, pressy;     // 按下鼠标时记录的鼠标位置
		let temp_vertexs;       //临时存储

		return {
			/**
			 * 在 gizmo 上按下鼠标时触发
			 * @param x 按下点的 x 坐标
			 * @param y 按下点的 y 坐标
			 * @param event mousedown dom event
			 */
			start: (x, y, event, param) => {
				y = this._view.offsetHeight - y;
				start_vertex = null;
				pressx = x;
				pressy = y;
				const target = this.target;
				const node = this.node;
				const i = param.i;
				const type = param.type;
				const line_vertex = target.line_vertex;

				// 转换坐标点到节点下
				let position = cc.v2(x, y);
				position = Editor.GizmosUtils.snapPixelWihVec2(position);
				position = this._view.pixelToWorld(position);
				position = node.convertToNodeSpaceAR(position);


				if (type === 'line') {
					const len = line_vertex.length;
					line_vertex[len] = cc.v2();

					for (let index = len; index > (i + 1); index--) {
						line_vertex[index].x = line_vertex[index - 1].x;
						line_vertex[index].y = line_vertex[index - 1].y;
					}
					line_vertex[i + 1].x = round(position.x);
					line_vertex[i + 1].y = round(position.y);

					// Editor.log('onCreateMoveCallbacks start line', position);
					// temp_vertexs = line_vertex;
					target.line_vertex = line_vertex;
				}else if(type == 'circle'){
					let bDel = event.ctrlKey || event.metaKey;
					if (bDel){
						if (line_vertex.length > 3){
							line_vertex.splice(i, 1);
							target.line_vertex = line_vertex;
						}
					}
				}
			},

			/**
			 * 在 gizmo 上按下鼠标移动时触发
			 * @param dx 鼠标移动的 x 位移
			 * @param dy 鼠标移动的 y 位移
			 * @param event mousedown dom event
			 */
			update: (dx, dy, event, param) => {
				// Editor.log('onCreateMoveCallbacks update', param)

				const i = param.i;
				const type = param.type;
				if (type === 'circle') {
					// 获取 gizmo 依附的组件
					const target = this.target;
					const scaleX = target.node.scaleX;
					const scaleY = target.node.scaleY;
					const angle = target.node.angle * Math.PI / 180;
					const cos_angle = Math.cos(angle);
					const sin_angle = Math.sin(angle);
					dx = dx / this._view.scale / scaleX;
					dy = dy / this._view.scale / scaleY;
					const dx_new = dx * cos_angle + dy * sin_angle;
					const dy_new = -dx * sin_angle + dy * cos_angle;

					if (!start_vertex) {
						start_vertex = target.line_vertex[i].clone();
					}
					target.line_vertex[i].x = round(start_vertex.x + dx_new);
					target.line_vertex[i].y = round(start_vertex.y + dy_new);
					target.line_vertex = target.line_vertex;
					// temp_vertexs =  target.line_vertex;
					// this.adjustValue(target);
				}
			},

			/**
			 * 在 gizmo 抬起鼠标时触发
			 * @param event mousedown dom event
			 */
			end: (updated, event, param) => {
				const target = this.target;
				// target.line_vertex = temp_vertexs;
				target.editend();
			}
		};
	}

	onCreateRoot() {
		this._tool = this._root.group();
		const target = this.target;

		const circles = [];
		const lines = [];

		const getCircle = (i) => {
			let circle = circles[i];
			if (!circle) {
				circles[i] = circle = this._tool.circle()
					// 设置 fill 样式
					.fill({ color: 'rgba(33,149,245,0.8)' })
					// 设置点击区域，这里设置的是根据 fill 模式点击
					.style('pointer-events', 'fill')
					// 设置鼠标样式
					.style('cursor', 'move')
				// 注册点击事件
				this.registerMoveSvg(circle, circle, { cursor: 'move' });
			}
			circle.i = i;
			circle.type = 'circle';
			return circle;
		}

		const getLine = (i) => {
			let line = lines[i];
			if (!line) {
				lines[i] = line = this._tool.line()
					.stroke({ color: '#2195F555', width: 16 })
				// 设置鼠标样式
				// .style('cursor', 'move')
				// 注册点击事件
				this.registerMoveSvg(line, line, { cursor: 'pointer', ignoreWhenHoverOther: true });
			}
			line.i = i;
			line.type = 'line';
			return line;
		}


		this._tool.plot = (points, position) => {
			this._tool.move(position.x, position.y);
			circles.forEach(v => v.radius(0));
			lines.forEach(v => v.plot(0, 0, 0, 0));
			points.map((v, i) => {
				const v_next = points[(i + 1)];
				const line = getLine(i);
				const circle = getCircle(i);
				if (i < points.length - 1) {
					line.plot(v.x, v.y, v_next.x, v_next.y);
				}
				circle.center(v.x, v.y).radius(10 * (this._view.scale < 1 ? 1 : this._view.scale));
			})
		};
	}

	onUpdate() {
		let target = this.target;
		let node = this.node;
		let position = node.convertToWorldSpaceAR(cc.v2(0, 0));

		position = this.worldToPixel(position);

		position = Editor.GizmosUtils.snapPixelWihVec2(position);

		this._tool.plot(target.line_vertex.map((p) => {
			let scaleX = node.scaleX;
			let scaleY = node.scaleY;
			let angle = -node.angle * Math.PI / 180;
			const cos_angle = Math.cos(angle);
			const sin_angle = Math.sin(angle);

			const v = Editor.GizmosUtils.snapPixelWihVec2(p.mul(this._view.scale));
			return cc.v2(
				(v.x * cos_angle * scaleX + v.y * sin_angle * scaleY),
				-(-v.x * sin_angle * scaleX + v.y * cos_angle * scaleY)
			);
		}), position);
	}
}

module.exports = RegionalEditorGizmo;


