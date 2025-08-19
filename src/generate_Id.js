function generate_Id(title) {
    let arr = [
        ..."ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghigklmnopqrstuvwxyz",
        ..."0123456789",
    ];

    let resultArrString = [];

    for (let i = 0; i < arr.length; i++) {
        let random = Math.trunc( Math.random() * arr.length );

        if (resultArrString.length <= 9) {
            resultArrString.push(arr[random]);
        }
    }

    let theString = `${title}_${resultArrString.join("")}`;

    return theString;
}

export default generate_Id;