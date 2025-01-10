class mergsort {
    constructor(arr) {
        this.arr = arr;
    }

    merge(left, right) {
        let result = [];
        let i = 0, j = 0;
        while (i < left.length && j < right.length) {
            if (left[i] < right[j]) {
                result.push(left[i]);
                i++; } else {
                result.push(right[j]);
    j++;
            }
        }
        while (i < left.length) {
            result.push(left[i]);
            i++;}
        while (j < right.length) {
            result.push(right[j]);
            j++;
        }
        return result;
    }

    sort(arr) {
        if (arr.length <= 1) return arr;
        let mid = Math.floor(arr.length / 2);
        let left = this.sort(arr.slice(0, mid));
        let right = this.sort(arr.slice(mid));
        return this.merge(left, right);
    }
}

let arr = [2, 500, 4, 6, 100, 6];
let mgrst = new mergsort(arr);
let sol = mgrst.sort(arr);
console.log(sol);
