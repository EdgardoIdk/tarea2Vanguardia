require('dotenv').config();

const { MongoClient } = require('mongodb');

async function main() {
	const client = new MongoClient(process.env.URI);

	try {
		await client.connect();
		console.log('Conectado correctamente');
	} finally {
		await client.close();
	}
}

main().catch(console.error);
