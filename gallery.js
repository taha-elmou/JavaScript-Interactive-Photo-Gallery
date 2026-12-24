function upDate(previewPic) {
  // Change l'image de fond du div #image
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
  // Change le texte du div #image avec le texte alternatif (alt)
  document.getElementById("image").innerHTML = previewPic.alt;
}

function unDo() {
  // Remet l'image de fond à vide
  document.getElementById("image").style.backgroundImage = "url('')";
  // Remet le texte par défaut
  document.getElementById("image").innerHTML = "Hover over an image below to display here.";
}
