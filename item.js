export class Items {
    #id;
    #img;
    #itemName;
    #disc;
    #price;

    constructor(_img, _itemName, _disc, _price, _id) {
        this._ID = _id;
        this.Img = _img;
        this.ItemName = _itemName;
        this.Disc = _disc;
        this.Price = _price;

    }

    set _ID(_id) {
        this.#id = _id;
    }

    get _ID() {
        return this.#id;
    }

    set Img(_img) {
        this.#img = _img;
    }

    get Img() {
        return this.#img;
    }

    set ItemName(_itemName) {
        this.#itemName = _itemName;
    }

    get ItemName() {
        return this.#itemName;
    }

    set Disc(_disc) {
        this.#disc = _disc;
    }


    get Disc() {
        return this.#disc;
    }

    set Price(_price) {
        this.#price = _price;
    }

    get Price() {
        return this.#price;
    }
}

export async function itemsFetch() {

    let res = await fetch('https://fakestoreapi.com/products');
    return res;

}