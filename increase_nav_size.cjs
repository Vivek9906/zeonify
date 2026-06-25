const fs = require('fs');
let css = fs.readFileSync('src/style.css', 'utf8');

const appends = `

/* NAVBAR SIZE INCREASE */
.navbar {
  padding: 16px 36px !important;
}
.nav-links {
  gap: 2rem !important;
}
.nav-link {
  font-size: 1rem !important;
}

@media (max-width: 768px) {
  .navbar {
    padding: 12px 24px !important;
  }
  .nav-links {
    gap: 1.25rem !important;
  }
  .nav-link {
    font-size: 14px !important;
  }
}
`;

fs.writeFileSync('src/style.css', css + appends);
console.log('Navbar size increased.');
