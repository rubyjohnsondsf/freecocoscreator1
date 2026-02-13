import Model from "../../ccstudio/data/Model";
import AudioMgr from "../../ccstudio/utils/AudioMgr";
import Utils from "../../ccstudio/utils/Utils";
import ControlPanel from "./ControlPanel";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Coin extends cc.Component {


    onLoad() {

    }
    onBeginContact(contact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (selfCollider.node.name == 'Coin' && otherCollider.node.name == 'Truck') {//暂时叫这个名字

            AudioMgr.Instance().playSFX('coinCollect')
            ControlPanel.instance.flyCoin(this.node)
            this.node.destroy()
        }
    }
    start() {

    }

    // update (dt) {}
}
