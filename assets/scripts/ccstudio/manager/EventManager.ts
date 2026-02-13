import { EventDispatcher } from "./EventDispatcher";

export class EventManager {
    private static inst: EventManager = null;
    public static get Inst(): EventManager {
        if (this.inst === null) {
            this.inst = new EventManager();
        }
        return this.inst;
    }

    ed: EventDispatcher;

    constructor() {
        this.ed = new EventDispatcher();
    }

    public event(name: string, ...args: any[]) {
        this.ed.event(name as any, args);
    }

    public on(name: string, caller: any, listener: Function): void {
        this.ed.on(name as any, caller, listener);
    }

    public off(name: string, caller: any, listener: Function): void {
        this.ed.off(name as any, caller, listener);
    }

    public offAll(name: string) {
        this.ed.offAll(name);
    }

    public offAllCaller(_this: any) {
        this.ed.offAllCaller(_this);
    }

    public HasListener(name: string) {
        return this.ed.hasListener(name);
    }
}


export enum EventType {
    GameShow = "GameShow",
    GameHide = "GameHide",
    DRAW_GIFT = "DRAW_GIFT",

}