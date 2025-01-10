let arr=[2,3,4,5,6,10,25];


function Binary(arr,trg){

    let start=0;
    let end=arr.length-1;
    while(start<end){
        let mid=Math.floor((start+end)/2);
        if(arr[mid]==trg){
            return mid;
        }
        if(arr[mid]<trg){
            start=mid+1;
        }else{
            end=mid-1;
        }

    };
    return -1;

}

console.log(Binary(arr,10));
