
import GameConst from "../../ccstudio/common/GameConst";
import BasePanel from "../../ccstudio/component/BasePanel";
import Model from "../../ccstudio/data/Model";
import WXTTUtils from "../../ccstudio/manager/WXTTUtils";
import WindowManager from "../../ccstudio/manager/WindowManager";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ResultWin extends BasePanel {
    txt_coin: cc.Label
    onBtnClicked(e: any, name: string) {
        if (name == 'btn_get') {
            Model.game.coin += Model.game.earnCoin
            Model.save()
            this.nextLevel()

        } else if (name == 'btn_double') {
            WXTTUtils.showVideo((val) => {
                if (val == 0) {
                    Model.game.coin += Model.game.earnCoin * 2
                    Model.save()
                    this.nextLevel()
                }
            })
        }
    }

    start() {
        this.txt_coin.string = Model.game.earnCoin + ''
        Model.game.level++

    }
    nextLevel() {
        if (Model.game.level > GameConst.totalLevel) {
            cc.director.loadScene('main', () => {
                WindowManager.Instance().open(GameConst.winPath.ShopWin)
            })
        } else {
            cc.director.loadScene('game', () => {
                WindowManager.Instance().open(GameConst.winPath.ShopWin)
            })
        }

    }

    // update (dt) {}
}
