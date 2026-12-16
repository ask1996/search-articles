var client = require('./connection');

client.indices.create({
    index:'article'
},function(err,resp,status){
if(err){
    console.log(err);
}else{
    console.log('create index response', resp);
}
})