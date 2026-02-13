import GameConst from "../../ccstudio/common/GameConst";
import BasePanel from "../../ccstudio/component/BasePanel";
import WXTTUtils from "../../ccstudio/manager/WXTTUtils";
import WindowManager from "../../ccstudio/manager/WindowManager";
import AudioMgr from "../../ccstudio/utils/AudioMgr";

const { ccclass, property } = cc._decorator;

@ccclass
export default class LoseWin extends BasePanel {

    start() {
        WXTTUtils.showInterstitialAd();
        WXTTUtils.showBanner()
    }
    close(b): void {
        super.close(b)
        WXTTUtils.destroyBanner()
    }

    onBtnClicked(e, name) {
        switch (name) {
            case 'btn_refresh':
                this.close(true);
                cc.director.loadScene('game')
                break
            case 'btn_shop':
                WindowManager.Instance().open(GameConst.winPath.ShopWin)
                break
        }
    }
}
