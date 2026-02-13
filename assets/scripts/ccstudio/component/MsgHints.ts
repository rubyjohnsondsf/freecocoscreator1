import WindowManager, { UILayer } from "../manager/WindowManager";
import Utils from "../utils/Utils";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MsgHints extends cc.Component {
    setMsg(str: string) {
        this.node.getComponentInChildren(cc.Label).string = str;
        this.node.setScale(cc.v3(0, 0, 0));
        this.node.y = cc.winSize.height * 0.3;
        cc.tween(this.node).to(0.1, { scale: 1.1 }).to(0.1, { scale: 0.9 }).to(0.1, { scale: 1 }).delay(0.5).by(0.5, { y: 100 }).removeSelf().start();
    }

    public static show(msg: string) {
        Utils.loadRes("common/MsgHints", "prefabs", cc.Prefab, (err: Error, res: cc.Prefab) => {
            let win: cc.Node = cc.instantiate(res)
            win.parent = WindowManager.Instance().getLayer(UILayer.最顶层);
            win.getComponent(MsgHints).setMsg(msg);
        });
    }
}