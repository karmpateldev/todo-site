import cryptoJs from "crypto-js";

const encrypt = (text) => {
    var data = cryptoJs.AES.encrypt(text.toString(), 'Encryptionanddecryption').toString();
    return data;
};

const decrypt = (text) => {
    var data = cryptoJs.AES.decrypt(text.toString(), 'Encryptionanddecryption');
    data = data.toString(cryptoJs.enc.Utf8);
    return data;
};

const convertArray = (arr) => {

    arr.forEach(function(item){
            item.title = decrypt(item.title);
            item.note = decrypt(item.note);
    })

    return arr;

};

export { encrypt, decrypt, convertArray };