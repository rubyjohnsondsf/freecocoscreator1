import WindowManager, { UILayer } from "../manager/WindowManager";
import BaseUI from "./BaseUI";
import Component from "./Component";

const { ccclass, property } = cc._decorator;

@ccclass
export default abstract class BasePanel extends BaseUI {
    abstract onBtnClicked(e, name: string);
    winInfo: { name: string, path: string, bundle: string, layer?: UILayer }
    data: any

    onCreate(data) {
        this.data = data
    }

    onShow(data) {

    }

    onHide() {
      
    }

    close(destory: boolean = true) {
        WindowManager.Instance().removeWindow(this.winInfo, destory);
    }
    //销毁之前处理一些回收
    onRecycle() {

    }
}