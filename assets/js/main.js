// Query Selectors
const doc = document;
const getId = "getElementById";
const inputUrl = doc[getId]("inputUrl");
const decodedUrl = doc[getId]("decodedUrl");
const decodeBtn = doc[getId]("decodeBtn");
const copyBtn = doc[getId]("copyBtn");
const clearBtn = doc[getId]("clearBtn");
const decodedUrlHidden = doc[getId]("decodedUrlHidden");

// Decode Button
decodeBtn.addEventListener("click", function () {
   if (inputUrl.value === "") {
      window.alert("Oops, The Encoded URL is empty.");
      return false;
   } else {
      decodeBtn.innerHTML = "Decoding...";
      decodeBtn.disabled = true;
      setTimeout(() => {
         let a = inputUrl.value;
         a = a ? (() => {
            a = decodeURIComponent(a);
            const i = a.indexOf("%3f");
            if (i !== -1) {
               const a1 = a.substring(0, i);
               let a2 = a.substring(i).replace(/%20/g, "+");
               return a1 + a2;
            }
            return a;
         })() : a;
         decodedUrl.value = a;
         decodeBtn.innerHTML = "Decode";
         decodeBtn.disabled = false;
         decodedUrlHidden.classList.remove("hidden");
      }, 1000);
   }
});

// Copy Button
copyBtn.addEventListener("click", function () {
   if (inputUrl.value === "") {
      window.alert("Oops, The Encoded URL is empty.");
      return false;
   } else {
      copyBtn.innerHTML = "Copying...";
      copyBtn.disabled = true;
      setTimeout(() => {
         copyBtn.innerHTML = "Copy";
         copyBtn.disabled = false;
      }, 1000);
      decodedUrl.select();
      document.execCommand("copy");
   }
});

// Clear Button
clearBtn.addEventListener("click", function () {
   if (inputUrl.value === "") {
      window.alert("Oops, The Encoded URL is empty.");
      return false;
   } else {
      clearBtn.innerHTML = "Clearing...";
      clearBtn.disabled = true;
      setTimeout(() => {
         inputUrl.value = "";
         decodedUrl.value = "";
         clearBtn.innerHTML = "Clear";
         clearBtn.disabled = false;
         decodedUrlHidden.classList.add("hidden");
      }, 1000);
   }
});