# Admin Scripts

## Creating an Admin User

To promote a user to admin role, use the `createAdmin.js` script:

### Usage:

```bash
node scripts/createAdmin.js <email>
```

### Example:

```bash
node scripts/createAdmin.js admin@example.com
```

### What it does:

1. Connects to your MongoDB database (using `DB_URL` from `.env`)
2. Finds the user by email (checks all possible email fields)
3. Promotes the user to admin role
4. Displays confirmation

### Requirements:

- The user must already be registered in the system
- `DB_URL` must be set in your `.env` file
- The script must be run from the `Backend` directory

### Notes:

- If the user is already an admin, the script will notify you
- If the user is not found, the script will exit with an error
- The script automatically closes the database connection when done

