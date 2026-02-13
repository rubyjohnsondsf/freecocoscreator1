import GameConst from "../common/GameConst";
import ModelBase, { save } from "./ModelBase";

export default class GameModel extends ModelBase {

    @save
    private _coin: number = 0;
    public get coin(): number {
        return this._coin;
    }
    public set coin(value: number) {
        this._coin = value;
        cc.director.emit(GameConst.GameEvent.UpdateCoin)
    }

    //已经解锁的装饰道具
    @save public unlockedItems:number[]=[]

    @save public selectedSticker:number=0
    @save public selectedTexture:number=0
    @save public selectedColor:number=0
    @save public selectedRim:number=0

    //游戏中获得的金币
    public earnCoin:number=0

    @save public level:number=1

    setDefault() {
    }


    public setData(data: any) {
        super.setData(data)
        // this.selectedLevel = this.level
    }



}
