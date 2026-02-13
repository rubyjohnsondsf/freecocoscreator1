
import GameConst from "../../ccstudio/common/GameConst";
import BasePanel from "../../ccstudio/component/BasePanel";
import WindowManager from "../../ccstudio/manager/WindowManager";
import WXTTUtils from "../../ccstudio/manager/WXTTUtils";
import AudioMgr from "../../ccstudio/utils/AudioMgr";

//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default class PauseWin extends BasePanel {
    start() {
        WXTTUtils.showInterstitialAd();
        WXTTUtils.showBanner()
    }

    onBtnClicked(e, name) {
        
        switch (name) {
            case 'btn_continue':
                this.close(true);
                break
            case 'btn_refresh':
                this.close(true);
                cc.director.loadScene('game')
                break
            case 'btn_shop':
                WindowManager.Instance().open(GameConst.winPath.ShopWin)
                break
        }
    }
    close(bol): void {
        super.close(bol)
        WXTTUtils.destroyBanner()
    }
}
