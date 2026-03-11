class HashMap {
  constructor(loadFactor = 0.75, capacity = 16) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = new Array(capacity).fill(null).map(() => []);
    this.size = 0;
  }

  hash(key) {
    let hashCode = 0;
    const primeNumber = 31;
    
    for (let i = 0; i < key.length; i++) {
      hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
    }
    
    return hashCode;
  }

  checkIndex(index) {
    if (index < 0 || index >= this.buckets.length) {
      throw new Error("Trying to access index out of bounds");
    }
  }

  resize() {
    const oldBuckets = this.buckets;
    this.capacity *= 2;
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;

    for (const bucket of oldBuckets) {
      for (const [key, value] of bucket) {
        this.set(key, value);
      }
    }
  }

  set(key, value) {
    const index = this.hash(key);
    this.checkIndex(index);
    
    const bucket = this.buckets[index];
    
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket[i][1] = value;
        return;
      }
    }
    
    bucket.push([key, value]);
    this.size++;
    
    if (this.size / this.capacity > this.loadFactor) {
      this.resize();
    }
  }

  get(key) {
    const index = this.hash(key);
    this.checkIndex(index);
    
    const bucket = this.buckets[index];
    
    for (const [k, v] of bucket) {
      if (k === key) {
        return v;
      }
    }
    
    return null;
  }

  has(key) {
    const index = this.hash(key);
    this.checkIndex(index);
    
    const bucket = this.buckets[index];
    
    for (const [k] of bucket) {
      if (k === key) {
        return true;
      }
    }
    
    return false;
  }

  remove(key) {
    const index = this.hash(key);
    this.checkIndex(index);
    
    const bucket = this.buckets[index];
    
    for (let i = 0; i < bucket.length; i++) {
      if (bucket[i][0] === key) {
        bucket.splice(i, 1);
        this.size--;
        return true;
      }
    }
    
    return false;
  }

  length() {
    return this.size;
  }

  clear() {
    this.buckets = new Array(this.capacity).fill(null).map(() => []);
    this.size = 0;
  }

  keys() {
    const keysArray = [];
    
    for (const bucket of this.buckets) {
      for (const [key] of bucket) {
        keysArray.push(key);
      }
    }
    
    return keysArray;
  }

  values() {
    const valuesArray = [];
    
    for (const bucket of this.buckets) {
      for (const [, value] of bucket) {
        valuesArray.push(value);
      }
    }
    
    return valuesArray;
  }

  entries() {
    const entriesArray = [];
    
    for (const bucket of this.buckets) {
      for (const [key, value] of bucket) {
        entriesArray.push([key, value]);
      }
    }
    
    return entriesArray;
  }
}

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log('Initial size:', test.length());
console.log('Initial capacity:', test.capacity);
console.log('Initial load factor:', test.size / test.capacity);

test.set('apple', 'green');
test.set('banana', 'brown');
console.log('\nAfter overwriting apple and banana:');
console.log('apple:', test.get('apple'));
console.log('banana:', test.get('banana'));
console.log('Size still:', test.length());

test.set('moon', 'silver');
console.log('\nAfter adding moon (should trigger resize):');
console.log('New size:', test.length());
console.log('New capacity:', test.capacity);
console.log('New load factor:', test.size / test.capacity);

console.log('\n--- Testing all methods after resize ---');
console.log('Get existing key (lion):', test.get('lion'));
console.log('Get non-existing key (sun):', test.get('sun'));
console.log('Has key (moon):', test.has('moon'));
console.log('Has key (sun):', test.has('sun'));

console.log('\nRemoving dog:', test.remove('dog'));
console.log('Has dog after removal:', test.has('dog'));
console.log('New size:', test.length());

console.log('\nAll keys:', test.keys());
console.log('All values:', test.values());
console.log('All entries:', test.entries());

test.clear();
console.log('\nAfter clear:');
console.log('Size:', test.length());
console.log('Keys:', test.keys());