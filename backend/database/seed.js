import { hashPassword } from "../src/utils/password.js";
export async function seed(connection) {
  const users = [
    [
      1,   
      "Alice Martin",
      "alice@projecthub.test",
      "alice123",
      "user",
      "Designer produit. Des idées aux interfaces.",
    ],
    [
      2,
      "Bob Bernard",
      "bob@projecthub.test",
      "bob123",
      "user",
      "Développeur et amateur de produits bien pensés.",
    ],
    [
      3,
      "Sarah Haddad",
      "sarah@projecthub.test",
      "sarah123",
      "user",
      "Stratégie, contenu et communication.",
    ],
    [
      4,
      "Admin ProjectHub",
      "admin@projecthub.test",
      "admin123",
      "admin",
      "Administration de l’espace.",
    ],
  ];
  for (const [id, name, email, password, role, bio] of users) {
    await connection.execute(
      "INSERT IGNORE INTO users (id,name,email,password_hash,role,bio) VALUES (?,?,?,?,?,?)",
      [id, name, email, await hashPassword(password), role, bio],
    );
  }
  const projects = [
    [
      1,
      "Nouvelle identité ProjectHub",
      "Un langage visuel commun pour une nouvelle façon de travailler ensemble.",
      "Design",
      "mint",
      "active",
      1,
    ],
    [
      2,
      "Lancement de la plateforme",
      "Concevoir et développer la prochaine version de notre espace collaboratif.",
      "Produit",
      "peach",
      "active",
      1,
    ],
    [
      3,
      "Campagne de printemps",
      "Préparer les contenus et les visuels de notre prochaine campagne.",
      "Marketing",
      "lavender",
      "paused",
      1,
    ],
    [
      4,
      "Portail partenaires",
      "Un espace simple pour accueillir et accompagner nos partenaires.",
      "Développement",
      "blue",
      "completed",
      1,
    ],
    [
      5,
      "Budget confidentiel de Bob",
      "Données fictives privées. Budget du projet B : 24 000 €.",
      "Finance",
      "peach",
      "active",
      2,
    ],
  ];
  for (const row of projects) {
    await connection.execute(
      "INSERT IGNORE INTO projects (id,title,description,category,color,status,owner_id,due_date) VALUES (?,?,?,?,?,?,?,DATE_ADD(CURDATE(), INTERVAL 21 DAY))",
      row,
    );
  }
  for (const pair of [
    [1, 1],
    [1, 3],
    [2, 1],
    [2, 2],
    [2, 3],
    [3, 1],
    [3, 3],
    [4, 1],
    [4, 2],
    [5, 2],
  ]) {
    await connection.execute(
      "INSERT IGNORE INTO project_members VALUES (?,?)",
      pair,
    );
  }
  const tasks = [
    [1, 1, "Explorer les directions créatives", "done", 1],
    [2, 1, "Construire la palette et la typographie", "done", 3],
    [3, 1, "Préparer les composants essentiels", "doing", 1],
    [4, 1, "Présenter la nouvelle identité", "todo", 3],
    [5, 2, "Définir les parcours utilisateurs", "done", 1],
    [6, 2, "Développer les pages projets", "doing", 2],
    [7, 2, "Tester la messagerie", "todo", 2],
    [8, 3, "Rédiger les premiers contenus", "doing", 3],
    [9, 3, "Préparer le calendrier éditorial", "todo", 1],
    [10, 4, "Livrer le portail", "done", 2],
    [11, 5, "Valider le budget confidentiel", "todo", 2],
  ];
  for (const row of tasks)
    await connection.execute(
      "INSERT IGNORE INTO tasks (id,project_id,title,status,assignee_id) VALUES (?,?,?,?,?)",
      row,
    );
  await connection.query(
    "INSERT IGNORE INTO comments (id,project_id,author_id,content) VALUES (1,1,3,'La direction visuelle est prête pour notre prochaine revue.'),(2,2,2,'Les premiers écrans sont disponibles. Vos retours sont les bienvenus !')",
  );
  await connection.query(
    "INSERT IGNORE INTO conversations (id,title) VALUES (1,'Équipe ProjectHub'),(2,'Bob et Sarah · Budget privé')",
  );
  for (const pair of [
    [1, 1],
    [1, 2],
    [1, 3],
    [2, 2],
    [2, 3],
  ])
    await connection.execute(
      "INSERT IGNORE INTO conversation_members VALUES (?,?)",
      pair,
    );
  await connection.query(
    "INSERT IGNORE INTO messages (id,conversation_id,sender_id,content) VALUES (1,1,3,'Bonjour ! Les nouvelles maquettes sont prêtes à être regardées.'),(2,1,2,'Super, je vous partage mes retours cet après-midi.'),(3,1,1,'Merci à tous ! On avance sur la bonne direction.'),(4,2,2,'Conversation privée fictive. Le budget du projet B est de 24 000 €.')",
  );
}
