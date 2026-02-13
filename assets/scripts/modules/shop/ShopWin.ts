
import GameConst from "../../ccstudio/common/GameConst";
import BasePanel from "../../ccstudio/component/BasePanel";
import MsgHints from "../../ccstudio/component/MsgHints";
import Model from "../../ccstudio/data/Model";
import Utils from "../../ccstudio/utils/Utils";

const { ccclass, property } = cc._decorator;

//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
@ccclass
export default class ShopWin extends BasePanel {

    node_item: cc.Node = null
    node_box: cc.Node = null

    txt_coin: cc.Label

    onBtnClicked(e: any, name: string) {
        if (name == 'btn_close') {
            this.close()
        }
    }
    start(): void {

        this.updateCoin()
        this.createItems()

        cc.director.getPhysicsManager().enabled = false
    }
    protected onDestroy(): void {
        let scene = cc.director.getScene()
        if (scene.name == 'game')
            cc.director.getPhysicsManager().enabled = true
    }
    updateCoin() {
        this.txt_coin.string = Model.game.coin + ''
    }
    createItems() {
        for (let i = 1; i <= 24; i++) {
            let item = cc.instantiate(this.node_item)
            item.parent = this.node_box
            let icon = item.getChildByName('icon')
            let cfg = GameConst.ItemCfg[i - 1]
            Utils.setSpriteFrame(icon.getComponent(cc.Sprite), 'textures/icon/' + cfg.icon)//todo

            let costUi = item.getChildByName('coin')
           

            costUi.getChildByName('txt').getComponent(cc.Label).string = cfg.price + ''
            let idx = Model.game.unlockedItems.indexOf(i)
            costUi.active = idx == -1


            item.on(cc.Node.EventType.TOUCH_START, () => {
                let idx = Model.game.unlockedItems.indexOf(i)
                if (idx == -1) {
                    if (Model.game.coin >= cfg.price) {
                        Model.game.coin -= cfg.price
                        Model.game.unlockedItems.push(i)


                        this.updateCoin()
                        costUi.active = false

                        this.setSelected(i)
                    } else {
                        MsgHints.show("金币不足！")
                        // cc.log('money enough')
                    }
                } else {
                    this.setSelected(i)
                }

            }, this)


        }
    }
    setSelected(i) {
        let cfg = GameConst.ItemCfg[i - 1]
        let type = Math.floor((i - 1) / 6) + 1
        if (type == 1)
            Model.game.selectedSticker = cfg.idx
        else if (type == 2)
            Model.game.selectedTexture = cfg.idx
        else if (type == 3)
            Model.game.selectedColor = cfg.idx
        else if (type == 4)
            Model.game.selectedRim = cfg.idx

        cc.director.emit(GameConst.GameEvent.UpdateItem)
        Model.save()
    }
    // update (dt) {}
}
