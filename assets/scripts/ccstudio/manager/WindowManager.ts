
import BasePanel from "../component/BasePanel";
import Utils from "../utils/Utils";
import BusyLoadingManager, { BUSY_TYPE } from "./BusyLoadingManager";
import Singleton from "./Singleton";
export enum UILayer {
	背景 = '背景',
	标题 = '标题',
	弹窗 = '弹窗',
	最顶层 = '最顶层',
}
export default class WindowManager extends Singleton {
	private _windowContainer: cc.Node;
	//弹出框字典
	private _windows: { [key: string]: BasePanel } = {};
	// //标记在显示列表里面的弹出框
	// private _showlist: { [key: string]: boolean } = {};

	private uiLayerMap: Map<UILayer, BasePanel[]> = new Map();

	public register(container: cc.Node): void {
		this._windowContainer = container;
		this._windows = {}
		this.uiLayerMap = new Map()

		for (let name in UILayer) {
			let node = new cc.Node(name);
			container.addChild(node);
			let w = node.addComponent(cc.Widget);
			w.left = w.right = w.top = w.bottom = 0;
			w.isAlignBottom = w.isAlignLeft = w.isAlignTop = w.isAlignRight = true;
			w.updateAlignment();

			this.uiLayerMap.set(name as any, []);
		}
	}

	public getLayer(layer: UILayer) {
		return this._windowContainer.getChildByName(layer);
	}

	async open(winInfo: { name: string, path: string, bundle: string, layer?: UILayer }, showData: any = null, onClose: Function = null, showBusy: boolean = true) {
		return new Promise((resolove, reject) => {
			let layer = winInfo.layer ? winInfo.layer : UILayer.弹窗
			let layerStack = this.uiLayerMap.get(layer);

			let hidename = ""
			if (layerStack.length > 0) {
				let topUI = layerStack[layerStack.length - 1];
				if (topUI.winInfo.name != winInfo.name) {
					hidename = topUI.winInfo.name;
				}
			}

			if (!showData) showData = {};
			if (onClose) showData.onClose = onClose;

			if (this._windows[winInfo.name] == null) {
				//加载Loading
				if (showBusy) BusyLoadingManager.ins.addBusy(BUSY_TYPE.RES);
				Utils.loadRes(winInfo.path + winInfo.name, winInfo.bundle, cc.Prefab, (error, assets: cc.Prefab) => {
					if (hidename != "") this.hide(hidename);
					let node = cc.instantiate(assets)
					node.parent = this.getLayer(winInfo.layer || UILayer.弹窗);

					let basePanel = node.getComponent(node.name) as BasePanel
					basePanel.winInfo = winInfo;
					this._windows[winInfo.name] = basePanel
					basePanel.onCreate(showData);
					basePanel.onShow(showData);
					this.checkStack(layerStack, basePanel);
					layerStack.push(basePanel);
					if (showBusy) BusyLoadingManager.ins.removeBusy(BUSY_TYPE.RES);

					resolove(basePanel);
				})
			} else {
				if (hidename != "") this.hide(hidename);

				this.checkStack(layerStack, this._windows[winInfo.name]);
				var panel: BasePanel = this._windows[winInfo.name];
				layerStack.push(panel);
				panel.node.active = true;
				panel.onShow(showData)
				resolove(panel);
			}
		})
	}

	private checkStack(uis: BasePanel[], ui: BasePanel) {
		let i = uis.indexOf(ui);
		if (i >= 0) {
			uis = uis.splice(i, 1);
		}
	}

	public removeWindow(winInfo: { name: string, path: string, bundle: string, layer?: UILayer }, destory: boolean = true): void {
		// if (!this._showlist[winInfo.name]) {
		// 	return null;
		// }
		let layer = winInfo.layer ? winInfo.layer : UILayer.弹窗;
		let layerStack = this.uiLayerMap.get(layer);
		if (layerStack.length > 0) {
			let topUI = layerStack[layerStack.length - 1];
			if (topUI.winInfo === winInfo) {
				topUI.data.onClose && topUI.data.onClose()
				topUI.onHide();
				layerStack.pop();
			}

			topUI = layerStack[layerStack.length - 1];
			if (topUI) {
				topUI.node.active = true;
				topUI.onShow(topUI.data);
			}
		}

		// this._showlist[winInfo.name] = null;
		// delete this._showlist[winInfo.name];

		if (destory) {
			var panel: BasePanel = this._windows[winInfo.name];
			panel.onRecycle()
			panel.node.destroy()

			this._windows[winInfo.name] = null
			delete this._windows[winInfo.name]
		}
		else {
			var panel: BasePanel = this._windows[winInfo.name];
			panel.node.active = false;
		}
	}

	/**
	 * 面板数据更新
	 * @param name 面板名称
	 * @param data 面板数据
	 * @param isShow 是否在显示的时候才更新
	 * 
	 */
	public panelDataUpdate(name: string, data: Object = null): void {

		if (this._windows[name]) {
			(this._windows[name] as BasePanel).onShow(data);
		}

	}
	/**
	 * 面板是否在场景上
	 */
	// public isShow(name: string): boolean {
	// 	return this._showlist[name];
	// }


	public getWin(name: string) {
		if (this._windows[name]) {
			return this._windows[name]
		}
		return null
	}

	public hide(name: string) {
		// if (!this._showlist[name]) {
		// 	return;
		// }
		var panel: BasePanel = this._windows[name];
		if (panel) {
			panel.onHide();
			panel.node.active = false;
		}
	}
}