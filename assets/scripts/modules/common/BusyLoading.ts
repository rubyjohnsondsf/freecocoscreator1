import Component from "../../ccstudio/component/Component";

const { ccclass, property } = cc._decorator;

@ccclass
export default class BusyLoading extends Component {
    @property(cc.Node)
    node_circle: cc.Node=null
    onEnable(): void {
        cc.Tween.stopAllByTarget(this.node_circle)
        cc.tween(this.node_circle).by(1, { angle: -360 }).repeatForever().start()
    }
}
