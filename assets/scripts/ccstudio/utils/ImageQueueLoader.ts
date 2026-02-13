import Utils from "./Utils";

export default class ImageQueueLoader {
    private arr = []
    private resList = []
    callback: Function
    load(res: { path: string, bundle: string }[], callback: Function) {
        this.arr = res
        this.callback = callback
        this.doNextLoad()
    }
    doNextLoad() {
        if (this.arr.length > 0) {
            let loadObj = this.arr.shift()
            Utils.loadRes(loadObj.path, loadObj.bundle, cc.Texture2D, (e, res: cc.Texture2D) => {
                this.resList.push(new cc.SpriteFrame(res))
                this.doNextLoad()
            })
        } else {
            this.callback(this.resList)
        }
    }
}