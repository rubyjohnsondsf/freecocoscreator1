import BaseUI from "../../ccstudio/component/BaseUI";
import LinkPrefab from "../../ccstudio/component/LinkPrefab";
import Booster from "./Booster";
import Coin from "./Coin";

const { ccclass, property } = cc._decorator;

@ccclass
export default class LevelControl extends BaseUI {
    link_bg: LinkPrefab




    onLoad(): void {
        let coins = this.node.getChildByName('Coins')
        let items = coins.children
        for (const item of items) {
            item.getComponent(cc.PhysicsCircleCollider).sensor = true
            item.addComponent(Coin)
            item.name = 'Coin'
        }

        let boosters = this.node.getChildByName('Boosters')
        let boosterItems = boosters.children
        for (const item of boosterItems) {
            item.getComponent(cc.PhysicsCircleCollider).sensor = true
            item.addComponent(Booster)
            item.name = 'Booster'

            cc.tween(item).to(0.5, { scale: 3 }).to(0.5, { scale: 2.8 }).union().repeatForever().start()
        }



    }


    start() {


    }


    // update (dt) {}
}
