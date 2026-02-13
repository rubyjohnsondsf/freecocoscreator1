import BasePanel from "../../ccstudio/component/BasePanel";
import WXTTUtils from "../../ccstudio/manager/WXTTUtils";
import AudioMgr from "../../ccstudio/utils/AudioMgr";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RestarConfirm extends BasePanel {

    node_ui: cc.Node

    private txt_value: cc.Label = null;
    onShow(data: any) {
        let { value } = data;
        this.txt_value.string = "-" + value;
        WXTTUtils.showInterstitialAd();
        this.node_ui.x = 600
        cc.tween(this.node_ui).to(0.25, { x: 0 }, { easing: 'backOut' }).start()
        // Core.soundManager.playSFX('failed')

    }
    click_buy() {

    }
    click_ad() {
        WXTTUtils.showVideo((code) => {
            if (code == 0) {
                this.data.callback(1)//1=继续 0=重玩
                this.close()
            }
        })
    }
    click_restart() {
        this.data.callback(0)
        this.close()
    }

    onBtnClicked(e, name) {
        AudioMgr.Instance().playSFX("Click")
        switch (name) {
            case 'btn_ad':
                this.click_ad()
                break
            case 'btn_retry':
                this.click_restart()
                break
        }
    }
}
