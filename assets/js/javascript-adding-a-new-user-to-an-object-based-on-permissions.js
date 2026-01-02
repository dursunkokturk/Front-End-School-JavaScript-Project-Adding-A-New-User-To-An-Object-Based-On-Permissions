/*

Yetkiye Göre Objeye Yeni Kullanıcı Ekleme

Aşağıda sistemde kayıtlı kullanıcıların ve yetkilerinin bulunduğu bir object vardır.

let users = {
  ali: "admin",
  ayse: "user",
  mehmet: "user"
};

1) Kullanıcıdan adını prompt ile alınız.
2) Girilen ad:

    Object içinde yoksa → "Kullanıcı bulunamadı" yazdırın.

Varsa:

    Yetkisi admin ise → yeni kullanıcı ekleme izni verin.
    Yetkisi user ise → "Ekleme yetkiniz yok" yazdırın.

3) Admin olan kullanıcıdan:

    Yeni kullanıcının adını
    Yetkisini (admin / user)

alıp object’e ekleyin.
4) Son durumda kullanıcı listesini console'da yazdırın.

*/

let users = {
  ali: "admin",
  ayse: "user",
  mehmet: "user"
};

let userName = prompt("Adınızı Giriniz");

let newUserName = {

}

if (!users.hasOwnProperty(userName)) {
  console.log("Kullanıcı Bulunamadı");
} else {
  if (users[userName] === "user") {
    console.log("Ekleme Yetkiniz Yok");
  } else if (users[userName] === "admin") {
    newUserName = prompt("Adınızı Giriniz");
    newUserRole = prompt("Kullanıcı Yetki Seviyesini Giriniz (admin/editor/user)");
    users[newUserName] = newUserRole;
  }
}

for (const [key, value] of Object.entries(users)) {
  console.log(`key: ${key}, value: ${value}`)
}