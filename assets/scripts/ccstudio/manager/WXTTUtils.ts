
import AudioMgr from "../utils/AudioMgr";

export class NavigateItem {
    appId: string;
    iconPath: string[];
    name: string;
    weight: number;
}
const wx = window["wx"]
export default class WXTTUtils {
    static bannerAd: any = null;
    static videoAd: any = null;
    static interstitialAd: any = null;
    static gridAd: any = null
    //格子广告是否加载成功
    static gridAdLoaded: boolean = true;


    static BANNER_ID: string = "adunit-a232af06f96fb58f"
    static VIDEO_ID: string = "adunit-255a5a170472e3bb"
    static CHAPIN_ID: string = "adunit-00bce761c50c94a0"
    static GRID_ID: string = "adunit-32efe2baabc05555";

    static APPID: string = "wxddc8d8c081f5dd4f"

    static navigatedata: { list: NavigateItem[], hideApps: string[] } = null;


    static navigateToMiniGame(msg: NavigateItem): Promise<void> {
        console.warn("navigate", msg)
        return new Promise((resolve, reject) => {
            wx && wx.navigateToMiniProgram({
                appId: msg.appId,
                path: "",
                // envVersion: "develop",
                success: function () {
                    console.log("-----------跳转小游戏:" + msg.name + "成功-----------")
                    resolve();
                },
                fail: function (res) {
                    console.log("-----------跳转小游戏:" + msg.name + "失败-----------")
                    console.log(JSON.stringify(res))
                    reject();
                }
            })
        });
    }

    public static share(callback = null) {
        if (window['wx']) {
            wx.shareAppMessage({
                title: '真实物理卡车驾驶，挑战多样难度！',
                imageUrl: 'icon.png',
                success: () => {
                    if (callback) {
                        callback()
                    }
                },
                fail: () => {

                }
            })
        }
    }
    static onShow(callback) {
        if (window['wx']) {
            wx.onShow(function () {
                if (callback) {
                    callback();
                }
            })
        }
    }
    static showShareMenu(): void {
        if (window['wx']) {
            wx.showShareMenu({
                menus: ['shareAppMessage', 'shareTimeline'],
                withShareTicket: true
            })
            wx.onShareAppMessage(function () {
                return {
                    title: '真实物理卡车驾驶，挑战多样难度！',
                    // imageUrl: 'icon.png'
                }
            })
        }
    }
    static jump(appid): void {
        if (window['wx']) {
            wx.navigateToMiniProgram({
                appId: appid,
                path: '',
                extraData: null,
                envVersion: 'release',
                success(res) {
                    console.log('跳转成功');
                }
            })
        }
    }
    static showTip(value: string) {
        if (window['wx']) {
            wx.showToast({ title: value, icon: 'none', duration: 1500 })
        }
    }
    static destroyBanner(): void {
        if (WXTTUtils.bannerAd != null) {
            WXTTUtils.bannerAd.destroy()
            WXTTUtils.bannerAd = null;
        }
    }

    static showBanner(): void {
        if (window['wx']) {

            var isIPX = false;
            wx.getSystemInfo({
                success: function (res) {
                    if (res.model.search('iPhone X') != -1) {
                        isIPX = true

                    }
                }
            })
            let offsetY = 0;
            if (isIPX) {
                offsetY = -30
                //  return
            }


            let winSize = wx.getSystemInfoSync();
            let bannerHeight = 80;
            let bannerWidth = 300;
            let bannerAd = wx.createBannerAd({
                adUnitId: WXTTUtils.BANNER_ID, adIntervals: 30,
                style: {
                    left: (winSize.windowWidth - bannerWidth) >> 1,
                    top: winSize.windowHeight - bannerHeight + offsetY,
                    width: bannerWidth
                }
            })
            WXTTUtils.bannerAd = bannerAd;
            WXTTUtils.bannerAd.show();
            //微信缩放后得到banner的真实高度，从新设置banner的top 属性
            bannerAd.onResize(res => {
                bannerAd.style.top = winSize.windowHeight - bannerAd.style.realHeight + offsetY;
            })

            bannerAd.onError(err => {
                // 进行适当的提示
                console.log("banner显示", err);
            })
        }
    }
    static initInterstitialAd() {
        if (window['wx']) {

            if (wx.createInterstitialAd) {
                WXTTUtils.interstitialAd = wx.createInterstitialAd({ adUnitId: WXTTUtils.CHAPIN_ID })
                WXTTUtils.interstitialAd.onLoad(() => {
                    console.log('插屏初始化成功')

                    WXTTUtils.showInterstitialAd()
                })
                WXTTUtils.interstitialAd.onError((err) => {
                    console.log('interstitialAd onError event emit', err)
                })
                WXTTUtils.interstitialAd.onClose((res) => {
                    console.log('interstitialAd onClose event emit', res)
                })

            }
        }
    }
    static showInterstitialAd() {
        if (WXTTUtils.interstitialAd) {
            console.log('显示插屏广告')
            WXTTUtils.interstitialAd.show().catch((err) => {
                console.error("插屏显示错误", err)
            })
        }

    }
    static initGridAd() {
        if (wx) {
            if (wx.createGridAd) {
                let gridAd = wx.createCustomAd({
                    adUnitId: WXTTUtils.GRID_ID,
                    adIntervals: 30,
                    style: {
                        top: 300,
                        left: 0,
                        width: 750,
                        fixed: true // fixed 只适用于小程序环境
                    }
                })
                gridAd.onError((err) => {
                    console.log('格子广告初始化错误', err);
                    if (err['errCode'] >= 1000 && err['errCode'] <= 1008) {
                        WXTTUtils.gridAdLoaded = false;
                    }
                });
                WXTTUtils.gridAd = gridAd;

                this.showGridAd();
            }
        }

    }
    static showGridAd() {
        console.log("显示格子", WXTTUtils.gridAd)
        if (WXTTUtils.gridAd) {
            WXTTUtils.gridAd.show().catch((err) => {
                console.error('格子广告显示错误', err)
            })
        }
    }
    static hideGrid(): void {
        if (WXTTUtils.gridAd != null) {
            WXTTUtils.gridAd.hide()
            // WXTTUtils.gridAd = null;
        }
    }
    static videoCall: Function = null
    static showVideo(call: Function): void {
        if (CC_DEV || cc.sys.isBrowser) {
            call(0)
            return
        }
        WXTTUtils.videoCall = call
        WXTTUtils.videoAd.show()
            .catch(() => {
                WXTTUtils.videoAd.load()
                    .then(() => WXTTUtils.videoAd.show())
                    .catch(err => {
                        console.log('激励视频 广告显示失败', err)
                        WXTTUtils.showTip('暂无视频可用！')


                    })
            })
    }
    static initVideo(): void {

        if (window['tt']) {
            WXTTUtils.BANNER_ID = "b9ejk28htm12537eej"
            WXTTUtils.VIDEO_ID = "3d54jb9l8he9d790eb"
            WXTTUtils.CHAPIN_ID = "dxvtvq305l28kf0ci8"
        }

        console.log("创建广告1")
        if (window['wx']) {
            if (WXTTUtils.videoAd != null) {
                return;
            }
            console.log("创建广告2")
            let videoAd = wx.createRewardedVideoAd({ adUnitId: WXTTUtils.VIDEO_ID })
            WXTTUtils.videoAd = videoAd

            videoAd.onLoad(() => {
                console.log('激励视频 广告加载成功')
            })

            videoAd.onError(err => {
                console.log(err)
                WXTTUtils.videoCall && WXTTUtils.videoCall(-1)
            })

            videoAd.onClose(res => {
                // 用户点击了【关闭广告】按钮
                // 小于 2.1.0 的基础库版本，res 是一个 undefined
                if (res && res.isEnded || res === undefined) {
                    this.lastautovideo = Date.now();
                    WXTTUtils.videoCall && WXTTUtils.videoCall(0)
                }
                else {
                    // 播放中途退出，不下发游戏奖励
                    WXTTUtils.videoCall && WXTTUtils.videoCall(-1)
                }

            });
        }


    }


    private static lastautovideo = 0;
    public static autoVide() {
        if (!NetControl.isContrilVersion()) {
            if (Date.now() - this.lastautovideo < 40 * 1000) return;
            this.lastautovideo = Date.now();
            this.showVideo(() => { })
        }
    }
    static vibrateShort() {
        console.warn("震动")
        if (wx && AudioMgr.Instance().vibrate)
            wx.vibrateShort()
    }

    static vibrateLong() {
        console.warn("震动")
        if (wx && AudioMgr.Instance().vibrate)
            wx.vibrateLong()
    }
}
