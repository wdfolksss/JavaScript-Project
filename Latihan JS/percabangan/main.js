let input_text=prompt('Masukan Nama:');
let nilai_absen=prompt('Masukan Nilai Absen:');
let nilai_uts=prompt('Masukan Nilai UTS:');
let nilai_tugas=prompt('Masukan Nilai Tugas:');

let rata_rata=(nilai_absen*0.3)+(nilai_uts*0.2)+(nilai_tugas*0.5);
let grade
if(rata_rata>=90){
    grade='A';
}else if(rata_rata>=80){
    grade='B';
}else if(rata_rata>=70){
    grade='C';
}else if(rata_rata>=60){
    grade='D';
}else{
    grade='E';
}
let keterangan
switch(grade){
    case 'A':
        Keterangan ='Amat Baik';
        break;
    case 'B':
        Keterangan ='Baik';
        break;
    case 'C':
        Keterangan ='Cukup';
        break;
    case 'D':
        Keterangan ='Kurang';
        break;
        default:
            keterangan ='Buruk';
}
console.log('=====REKAP NILAI=====');
console.log('Nama Anda      : ' + input_text);
console.log('Nilai Absen    : ' + nilai_absen);
console.log('Nilai UTS      : ' + nilai_uts);
console.log('Nilai Tugas    : ' + nilai_tugas);
console.log('================================');
console.log('Nilai Rata-rata     : ' + rata_rata);
console.log('Nilai Grade         : ' + grade);
console.log('Keterangan          : ' + Keterangan);
console.log('================================');