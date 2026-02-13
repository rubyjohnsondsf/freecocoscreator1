
import Utils from "../utils/Utils";

const { ccclass, property } = cc._decorator;
@ccclass
export default class PoolManager {


    pools: any = {};
    resKey: any = {}

    init(callback) {
        // Utils.loadRes('game/Card', 'prefabs', cc.Prefab, (e, res: cc.Prefab) => {

        //     this.resKey['Card'] = res
        //     for (let i = 0; i < 100; i++) {
        //         let node = cc.instantiate(res)
        //         this.recover('Card', node)
        //     }
        //     callback && callback()

        // })


        // Utils.loadRes('game/Line', 'prefabs', cc.Prefab, (e, res: cc.Prefab) => {
        //     this.resKey['Line'] = res
        //     for (let i = 0; i < 20; i++) {
        //         let node = cc.instantiate(res)
        //         this.recover('Line', node)
        //     }
        //     callback && callback()

        // })

        // Utils.loadRes('game/Star', 'prefabs', cc.Prefab, (e, res: cc.Prefab) => {
        //     this.resKey['Star'] = res
        //     for (let i = 0; i < 20; i++) {
        //         let node = cc.instantiate(res)
        //         this.recover('Star', node)
        //     }
        //     callback && callback()

        // })
        callback && callback()
    }

    get(key: string) {
        if (this.pools[key] == null) {
            this.pools[key] = new cc.NodePool()
        }
        if (this.pools[key].size() > 0) {
            let node = this.pools[key].get()
            return node.getComponent(node.name)
        }
        let node = cc.instantiate(this.resKey[key])
        return node.getComponent(node.name)

    }
    recover(key: string, node: cc.Node) {
        if (this.pools[key] == null) {
            this.pools[key] = new cc.NodePool()
        }
        this.pools[key].put(node)
    }


}


