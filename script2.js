function kiemTraNamNhuan() {
  const nam = Number(document.getElementById("inputNam").value);
  const hienThi = document.getElementById("ketQua");
  if (!nam || nam <= 0) {
    hienThi.innerText = "Vui lòng nhập một năm hợp lệ (lớn hơn 0)!";
    return;
  }
  const laNamNhuan = (nam % 400 === 0) || (nam % 4 === 0 && nam % 100 !== 0);
  if (laNamNhuan) {
    hienThi.innerText = `Năm ${nam} LÀ năm nhuận.`;
  } else {
    hienThi.innerText = `Năm ${nam} KHÔNG PHẢI là năm nhuận.`;
  }
}
