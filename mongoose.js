require('dotenv').config();

const mongoose = require('mongoose');

async function main() {
	try {
		await mongoose.connect(process.env.URI);
		console.log('Conectado con Mongoose correctamente');
	} finally {
		await mongoose.disconnect();
	}
}

main().catch(console.error);
