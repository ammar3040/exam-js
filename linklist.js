class node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class insert {
    constructor(linklist, data) {
        let newNode = new node(data);
        if (!linklist.head) {
            linklist.head = newNode;
        } else {
            let temp = linklist.head;
            while (temp.next) {
                temp = temp.next;
            }
            temp.next = newNode;
        }
    }
}

class deletenode {
    constructor(linklist, data) {
        if (!linklist.head) {
            console.log("List is empty");
            return;
        }

        if (linklist.head.data === data) {
            linklist.head = linklist.head.next;
            return;
        }

        let prev = null;
        let current = linklist.head;

        while (current && current.data !== data) {
            prev = current;
            current = current.next;
        }

        if (!current) {
            console.log("Element not found");
            return;
        }

        prev.next = current.next;
    }
}




class display {
    constructor(linkedList) {
        if (!linkedList.head) {
            console.log("List is empty");
            return;
        }
        let tmp = linkedList.head;
        while (tmp) {
            process.stdout.write(tmp.data + " ");
            tmp = tmp.next;
        }
        console.log();
    }
}

class llist {
    constructor() {
        this.head = null;
    }
}

let list = new llist();
new insert(list, 100);
new insert(list, 220);
new insert(list, 30);

new deletenode(list,220);
new display(list); 