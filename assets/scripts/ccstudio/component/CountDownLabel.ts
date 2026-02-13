const { ccclass, property } = cc._decorator;

@ccclass
export default class CountDownLabel extends cc.Component {

    label: cc.Label = null;

    totalTime: number = 0;
    currentTime: number = 0;
    endCallback: Function = null;
    updateCallback: Function = null;

    onLoad() {
        this.label = this.getComponent(cc.Label);
        this.totalTime = 60;
        this.label.string = this.formatTime(this.totalTime);
    }

    startCountdown(time: number, callback: Function,updateCallback:Function=null) {
        this.totalTime = time;
        this.currentTime = time;
        this.updateCallback=updateCallback
        this.endCallback = callback;

        this.schedule(this.updateCountdown, 1);//, this.totalTime - 1
    }

    private _pause = false;
    set pause(b) {
        this._pause = b;
    }

    get pause() {
        return this._pause;
    }

    updateCountdown() {
        if (this.pause) return;
        this.currentTime -= 1;
        this.updateCallback&&this.updateCallback(this.currentTime)
        if (this.currentTime <= 0) {
           
            this.stopCountdown();
            if (this.endCallback) {
                this.endCallback();
            }
            return;
        }

        this.label.string = this.formatTime(this.currentTime);
    }

    formatTime(seconds: number): string {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        const formattedMinutes = minutes < 10 ? `0${minutes}` : `${minutes}`;
        const formattedSeconds = remainingSeconds < 10 ? `0${remainingSeconds}` : `${remainingSeconds}`;
        return `${formattedMinutes}:${formattedSeconds}`;
    }

    stopCountdown() {
        this.unschedule(this.updateCountdown);
    }
}
