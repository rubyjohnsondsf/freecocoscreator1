import { UILayer } from "../manager/WindowManager";


export default class GameConst {
    static localDataKey: string = 'cargame'
    static winPath =
        {
            LoadingWin: { name: 'LoadingWin', path: 'loading/', bundle: 'prefabs', layer: UILayer.背景 },       
            LevelWin: { name: 'LevelWin', path: 'game/', bundle: 'prefabs', layer: UILayer.背景 },
            LoseWin: { name: 'LoseWin', path: 'game/', bundle: 'prefabs', layer: UILayer.弹窗 },
            RestarConfirm: { name: 'RestarConfirm', path: 'game/', bundle: 'prefabs' },

            ResultWin: { name: 'ResultWin', path: 'game/', bundle: 'prefabs', layer: UILayer.弹窗 },
            PauseWin: { name: 'PauseWin', path: 'game/', bundle: 'prefabs', layer: UILayer.弹窗 },         
            ShopWin: { name: "ShopWin", path: "shop/", bundle: "prefabs", layer: UILayer.弹窗 },
        }

        static ItemCfg =
        [
            { icon: "sticker1", price: 100, idx: 1 },
            { icon: "sticker2", price: 250, idx: 2 },
            { icon: "sticker3", price: 500, idx: 3 },
            { icon: "sticker4", price: 1000, idx: 4 },
            { icon: "sticker5", price: 2500, idx: 5 },
            { icon: "sticker6", price: 3500, idx: 6 },
            { icon: "texture1", price: 75, idx: 1 },
            { icon: "texture2", price: 150, idx: 2 },
            { icon: "texture3", price: 350, idx: 3 },
            { icon: "texture4", price: 1000, idx: 4 },
            { icon: "texture5", price: 2500, idx: 5 },
            { icon: "texture6", price: 4500, idx: 6 },
            { icon: "color1", price: 250, idx: 1 },
            { icon: "color2", price: 500, idx: 2 },
            { icon: "color3", price: 1500, idx: 3 },
            { icon: "color4", price: 2500, idx: 4 },
            { icon: "color5", price: 4000, idx: 5 },
            { icon: "color6", price: 5000, idx: 6 },
            { icon: "rim1", price: 300, idx: 1 },
            { icon: "rim2", price: 750, idx: 2 },
            { icon: "rim3", price: 1200, idx: 3 },
            { icon: "rim4", price: 3000, idx: 4 },
            { icon: "rim5", price: 4000, idx: 5 },
            { icon: "rim6", price: 7500, idx: 6 }

        ]

    static GameEvent =
        {
            UpdateItem: "UpdateItem",
            UpdateCoin: "UpdateCoin",
        }

    static totalLevel = 15;
    static TASK_REWARD = 50;//计时任务奖励

    static GROUP_FLOOR = "Floor"
}
