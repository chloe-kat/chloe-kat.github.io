function includeHTML() {
  var z, i, elmnt, file, xhttp;
  /* Loop through a collection of all HTML elements: */
  z = document.getElementsByTagName("*");
  for (i = 0; i < z.length; i++) {
    elmnt = z[i];
    /*Search for elements with a certain attribute:*/
    file = elmnt.getAttribute("w3-include-html");
    if (file) {
      /* Make an HTTP request using the attribute value as the file name: */
      xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function() {
        if (this.readyState == 4) {
          if (this.status == 200) {elmnt.innerHTML = this.responseText;}
          if (this.status == 404) {elmnt.innerHTML = "Page not found.";}
          /* Remove the attribute, and call this function once more: */
          elmnt.removeAttribute("w3-include-html");
          includeHTML();
        }
      }
      xhttp.open("GET", file, true);
      xhttp.send();
      /* Exit the function: */
      return;
    }
  }
    /* Reposition the page after all included files have loaded. */
  if (window.location.hash) {
    const targetId = window.location.hash.substring(1);
    const target = document.getElementById(targetId);

    if (target) {
      target.scrollIntoView({ block: "start" });
    }
  }

  initializeNavigation();
}

function initializeNavigation() {
  var toggles = document.querySelectorAll(".submenu-toggle");

  function setMenuState(button, isOpen) {
    var menuItem = button.closest(".has-submenu");
    var menuName = button.getAttribute("data-menu-name");

    menuItem.classList.toggle("is-open", isOpen);
    button.setAttribute("aria-expanded", isOpen ? "true" : "false");
    button.setAttribute("aria-label", (isOpen ? "Hide " : "Show ") + menuName + " submenu");
  }

  function closeMenus(exceptButton) {
    toggles.forEach(function(button) {
      if (button !== exceptButton) {
        setMenuState(button, false);
      }
    });
  }

  toggles.forEach(function(button) {
    var menuItem = button.closest(".has-submenu");

    button.addEventListener("click", function() {
      var willOpen = button.getAttribute("aria-expanded") !== "true";
      closeMenus(button);
      setMenuState(button, willOpen);
    });

    button.addEventListener("keydown", function(event) {
      if (event.key === "ArrowDown") {
        var firstLink = menuItem.querySelector(".submenu a");
        event.preventDefault();
        closeMenus(button);
        setMenuState(button, true);
        if (firstLink) {
          firstLink.focus();
        }
      }
    });

    menuItem.addEventListener("keydown", function(event) {
      if (event.key === "Escape" && menuItem.classList.contains("is-open")) {
        event.preventDefault();
        setMenuState(button, false);
        button.focus();
      }
    });
  });

  document.addEventListener("click", function(event) {
    if (!event.target.closest(".primary-menu")) {
      closeMenus();
    }
  });
}
