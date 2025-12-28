document.getElementById('resumeForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const skills = document.getElementById('skills').value;
      const experience = document.getElementById('experience').value;
      const photo = document.getElementById('photo').files[0];

      let imageTag = "";
      if (photo) {
        const reader = new FileReader();
        reader.onload = function(event) {
          imageTag = `<img src="${event.target.result}" alt="Profile Picture">`;
          generateResume(imageTag);
        };
        reader.readAsDataURL(photo);
      } else {
        generateResume("");
      }

      function generateResume(imageTag) {
        const output = `
          ${imageTag}
          <h2>${name}</h2>
          <p><strong>Email:</strong> ${email}</p>
          <h3>Skills:</h3>
          <p>${skills}</p>
          <h3>Experience:</h3>
          <p>${experience}</p>
        `;
        document.getElementById('resumeOutput').innerHTML = output;
      }
    });