class stack {
    constructor(){
        this.stack = [];
    }


     push(item) {
        this.stack[this.stack.length] = item;
      
    }

     pop() {
        if (this.stack.length) {
            let item = this.stack[this.stack.length - 1];
            this.stack.length = this.stack.length - 1;
            return item;
        }
    }

     peek() {
        if (this.stack.length) {
            return this.stack[this.stack.length - 1];
        }
    }

}
let stackq= new stack();  
stackq.push(1);
stackq.push(2);

stackq.pop()
console.log(stackq.pop());
stack
