
import Singleton from "../manager/Singleton";
import Utils from "./Utils";

export default class AudioMgr extends Singleton {

    public bgmVolume: number = 1;
    public sfxVolume: number = 1;
    public vibrate: number = 1;

    public static DEFAULT_VOLUME = 1

    bgmAudioID: number = -1;
    audioId: number = -1;
    musicIndex = Utils.getRandomInt(0, 4);

    sfxMap = {}
    loadSounds() {
        var t = cc.sys.localStorage.getItem("bgmVolume");
        var t1 = cc.sys.localStorage.getItem("sfxVolume");
        var t2 = cc.sys.localStorage.getItem("vibrate");

        this.bgmVolume = t == 0 ? Number(t) : AudioMgr.DEFAULT_VOLUME;
        this.sfxVolume = t1 == 0 ? Number(t1) : AudioMgr.DEFAULT_VOLUME;
        this.vibrate = t2 == 0 ? Number(t2) : 1

        this.playBGM("gameplay_2min");
    }
    playBgSeq() {
        var index = (this.musicIndex % 4) + 1
        this.playBGM('music' + index)
        this.musicIndex++
    }

    private bgm_url: string = "music1"
    async playBGM(url: string) {

        this.bgm_url = url;
        Utils.loadRes("sounds/" + url, "resources", cc.AudioClip, (e, res: cc.AudioClip) => {
            if (this.bgmAudioID >= 0) {
                cc.audioEngine.stop(this.bgmAudioID);
            }
            if (this.bgmVolume > 0) {
                this.bgmAudioID = cc.audioEngine.play(res, true, this.bgmVolume);
            }
        })


    }

    stopSFX(audioId: any) {
        var ok = cc.audioEngine.stop(audioId);
        return ok;
    }
    stopSFXByName(name: string) {
        let audioId = this.sfxMap[name]
        if (audioId) {
            cc.audioEngine.stop(audioId);

        }

    }

    private lastplaysfxtime = {};
    async playSFX(url: string, playDelay: number = 20) {

        if (this.lastplaysfxtime[url]) {
            if (Utils.getServerTime() - this.lastplaysfxtime[url] < playDelay) {
                // console.log(url,"跳过")
                return;
            }
        }

        this.lastplaysfxtime[url] = Utils.getServerTime();

        if(this.sfxMap[url])
        {
            this.stopSFXByName(this.sfxMap[url])
        }

        Utils.loadRes("sounds/" + url, "resources", cc.AudioClip, (e, res: cc.AudioClip) => {
            if (this.sfxVolume > 0) {
                this.audioId = cc.audioEngine.play(res, false, this.sfxVolume);
                this.sfxMap[url] = this.audioId
                return this.audioId;
            }
        })


    }

    pauseBGM() {
        if (this.bgmAudioID >= 0) {
            cc.audioEngine.pause(this.bgmAudioID);
            // cc.log("暂停bgm")
        }
    }

    resumBGM() {
        if (this.bgmAudioID >= 0) {
            cc.audioEngine.resume(this.bgmAudioID);
            // cc.log("恢复bgm")
        }
    }

    setBGMVolume(v: number, force: boolean = false) {
        if (this.bgmVolume != v || force) {
            cc.sys.localStorage.setItem("bgmVolume", v);
            this.bgmVolume = v;
            cc.audioEngine.setVolume(this.bgmAudioID, v);
        }
        if (this.bgmAudioID >= 0) {
            if (v > 0) {
                cc.audioEngine.resume(this.bgmAudioID);
            } else {
                cc.audioEngine.pause(this.bgmAudioID);
            }
        } else {
            if (this.bgmVolume > 0)
                this.playBGM(this.bgm_url);
        }
    }

    setSFXVolume(v: number, force: boolean = false) {
        if (this.sfxVolume != v || force) {
            cc.sys.localStorage.setItem("sfxVolume", v);
            this.sfxVolume = v;
            //设置音效大小会同时设置背景音乐的声音，不设置音效大小，本地音效依然可以受控使用，暂未找到原因
            // cc.audioEngine.setEffectsVolume(v);
        }
    }


    setVibrate(v: number) {
        if (this.vibrate != v) {
            cc.sys.localStorage.setItem("vibrate", v);
            this.vibrate = v;
            //设置音效大小会同时设置背景音乐的声音，不设置音效大小，本地音效依然可以受控使用，暂未找到原因
            // cc.audioEngine.setEffectsVolume(v);
        }
    }

}