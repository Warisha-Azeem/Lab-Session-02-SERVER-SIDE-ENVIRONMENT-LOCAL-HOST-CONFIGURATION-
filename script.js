// Verification Subroutine
window.onload = function() {
  const light = document.getElementById('status-light');
  const msg = document.getElementById('connection-msg');

  // Simulate Server Handshake
  setTimeout(() => {
    light.classList.add('online');
    msg.innerText = "LOCAL SERVER: ACTIVE (127.0.0.1)";
    console.log("Server Handshake Successful.");
  }, 1500);
};
