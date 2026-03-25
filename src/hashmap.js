export default class HashMap {

    constructor(){
        this.capacity = 25;
        this.loadFactor = 0.75;
        this.size = 0;
        this.buckets = new Array(this.capacity).fill(null)
                       .map(()=>[]);
    }

    hash(key){
        let hashCode = 0;
        const prime = 31;

        for(let i=0; i<key.length; i++){
            hashCode = (prime*hashCode+key.charCodeAt(i)) % 
                        this.capacity;
        }
        return hashCode;
    }
set(key,value){

    const index = this.hash(key);
    const bucket = this.buckets[index];

    for (let pair of bucket){
        if(pair[0]===key){
            pair[1] = value;
            return;
        }
    }

    bucket.push([key,value]);
    this.size++;
}

get(key){
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for(let pair of bucket){
        if(pair[0] === key)
            return pair[1];
    }
    return null;
}

has(key){
    return this.get(key)!=null;
}

remove(key){
    const index = this.hash(key);
    const bucket = this.buckets[index];

    for(let i=0; i<bucket.length; i++){
        if(bucket[i][0] === key){
            bucket.splice(i,1)
            this.size--;
            return true;
        }
    }
    return false;
}

length(){
    return this.size;
}

clear(){
    this.bucket = new Array (this.capacity).fill(null)
                  .map(()=>[]);
    this.size = 0;
}
keys(){
    return this.buckets.flat().map(pair=> pair[0]);
}

value(){
    return this.buckets.flat().map(pair=> pair[1]);
}
entries(){
    return this.buckets.flat();
}

resize() {
    const oldBuckets = this.buckets;

    this.capacity *= 2;
    this.buckets = new Array (this.capacity).fill(null).map(()=>[]);
    this.size = 0;

    for( let bucket of oldBuckets){
        for( let [key,value] of bucket){
            this.set(key,value);
        }
    }
}
}
