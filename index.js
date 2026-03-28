const myPromise = new Promise((resolve, reject) => {
    setTimeout(() => {
        let success = true;

        if (success) {
            resolve("Data Loaded Successfully");
        } else {
            reject("Error Occurred");
        }
    }, 2000);
});

myPromise.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
}).finally(() => {
    console.log("Operation Done");
});
0