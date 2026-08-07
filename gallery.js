/* Hàm xử lý khi rê chuột vào ảnh (mouseover) */
function upDate(previewPic) {
  /* 1. Kiểm tra sự kiện kích hoạt và in thông tin của previewPic (alt và src) */
  console.log("Event triggered: Mouse over image");
  console.log("Alt text:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  /* 2. Lấy thẻ div có id="image" */
  var imageDiv = document.getElementById("image");

  /* 3. Thay đổi nội dung văn bản thành thuộc tính alt của ảnh được trỏ tới */
  imageDiv.innerHTML = previewPic.alt;

  /* 4. Thay đổi ảnh nền (background-image) thành đường dẫn (src) của ảnh được trỏ tới */
  imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

/* Hàm xử lý khi di chuyển chuột ra khỏi ảnh (mouseleave / mouseout) */
function unDo() {
  /* 1. Lấy thẻ div có id="image" */
  var imageDiv = document.getElementById("image");

  /* 2. Cập nhật URL ảnh nền trở lại giá trị ban đầu (rỗng) */
  imageDiv.style.backgroundImage = "url('')";

  /* 3. Cập nhật lại nội dung văn bản về câu mặc định ban đầu */
  imageDiv.innerHTML = "Hover over an image below to display here.";
}