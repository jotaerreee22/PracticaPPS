

const fs = require('fs');

const path = require('path');

const db = require('./conexion');
 
function inicializarBD() {

    return new Promise((resolve, reject) => {
 
        const sql = fs.readFileSync(

            path.join(__dirname, 'schema.sql'),

            'utf8'

        );
 
        db.exec(sql, (err) => {

            if (err) return reject(err);
 
            db.all('PRAGMA table_info(usuarios)', (err, columnas) => {

                if (err) return reject(err);
 
                const existeFoto = columnas.some(

                    columna => columna.name === 'foto'

                );
 
                if (!existeFoto) {

                    db.run(

                        'ALTER TABLE usuarios ADD COLUMN foto TEXT',

                        (err) => {

                            if (err) return reject(err);
 
                            console.log('Columna foto añadida');

                            resolve();

                        }

                    );

                } else {

                    resolve();

                }

            });

        });

    });

}
 
module.exports = inicializarBD;

 
 