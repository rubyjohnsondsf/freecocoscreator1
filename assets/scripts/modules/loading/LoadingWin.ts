
import GameConst from "../../ccstudio/common/GameConst";
import BasePanel from "../../ccstudio/component/BasePanel";
import LinkPrefab from "../../ccstudio/component/LinkPrefab";
import Model from "../../ccstudio/data/Model";
import WindowManager from "../../ccstudio/manager/WindowManager";

import AudioMgr from "../../ccstudio/utils/AudioMgr";
import Truck from "../game/Truck";

//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default class LoadingWin extends BasePanel {
    txt_coin: cc.Label
    link_truck: LinkPrefab
    btn_play: cc.Button
    start(): void {
        cc.director.on(GameConst.GameEvent.UpdateCoin, this.updateCoin, this)
        this.updateCoin()

        this.link_truck.getPrefabComponect(Truck).rotate()

        cc.tween(this.btn_play.node).to(0.5, { scale: 1.2 }).to(0.5, { scale: 0.9 }).union().repeatForever().start()

        AudioMgr.Instance().playBGM('bg');

        this.link_truck.node.runAction(cc.sequence(cc.jumpBy(0.3, 0, 3, 0, 1), cc.jumpBy(0.3, 0, -3, 0, 1)).repeatForever())
    }
    onBtnClicked(e: any, name: string) {
        if (name == 'btn_shop') {
            WindowManager.Instance().open(GameConst.winPath.ShopWin)
        } else if (name == 'btn_play') {
            cc.director.loadScene("game")
        }
    }
    node_circleGround: cc.Node = null;
    update() {
        this.node_circleGround.angle += 0.5;

    }
    protected onDestroy(): void {
        cc.director.targetOff(this)
    }
    updateCoin() {
        this.txt_coin.string = Model.game.coin + ''
    }

}
