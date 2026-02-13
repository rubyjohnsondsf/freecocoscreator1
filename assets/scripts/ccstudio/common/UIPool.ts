import BaseUI from "../component/BaseUI";

const { ccclass, property,menu } = cc._decorator;
//有反复创建prefab的界面可以用该组件
@ccclass
@menu('公用组件/UIPool')

export default class UIPool extends BaseUI {

    @property(cc.Prefab)
    prefab: cc.Prefab = null;

    private _pool: cc.NodePool = new cc.NodePool();
    private _nodes: cc.Node[] = [];

    clear() {
        this._nodes.forEach(node => {
            this._pool.put(node);
        });
        this._nodes.length = 0;
    }

    get(): cc.Node {
        
        let node: cc.Node;
        if (this._pool.size() > 0) {
            node = this._pool.get();
        } else {
            node = cc.instantiate(this.prefab);
        }
        this._nodes.push(node);
        return node;
    }

    put(node: cc.Node | cc.Component) {
        if (node instanceof cc.Component) {
            node = node.node;
        }
        const index = this._nodes.indexOf(node);
        if (index >= 0) {
            cc.js.array.fastRemoveAt(this._nodes, index);
        }
        this._pool.put(node);
    }

    onDestroy() {
        
        this._pool.clear();
        this._pool = null;
        this._nodes.length = 0;
    }

}
