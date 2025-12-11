import Item from '../models/item'
import database from './database'
const itensRepository = {
    criar: (item: Item, callback: (id?: number) => void) => {
        const sql = 'INSERT INTO itens (nome, descricao) VALUES (?, ?)'
        const params = [item.nome, item.descricao]
        database.run(sql, params, function(_err) {
            callback(this?.lastID)
        })
    },
    lerTodos: (callback: (itens: Item[]) => void) => {
      const sql = 'SELECT * FROM itens'
      const params: any[] = []
      database.all(sql, params, (_err, rows) => {
        if (_err) {
            console.error("Erro ao ler itens:", _err);
            return callback([]); // Retorna array vazio em caso de erro
        }
        // CORREÇÃO 2: Forçamos o tipo (cast) para Item[]
        callback(rows as Item[])
      })
    },
    ler: (id: number, callback: (item?: Item) => void) => {
      const sql = 'SELECT * FROM itens WHERE id = ?'
      const params = [id]
      database.get(sql, params, (_err, row) => {
        if (_err) {
            console.error("Erro ao ler item:", _err);
            return callback(undefined);
        }
        // CORREÇÃO 3: Forçamos o tipo para Item
        callback(row as Item)
      })
    },
    atualizar: (id: number, item: Item, callback: (notFound: boolean) => void) => {
      const sql = 'UPDATE itens SET nome = ?, descricao = ? WHERE id = ?'
      const params = [item.nome, item.descricao, id]
      database.run(sql, params, function(_err) {
          callback(this.changes === 0)
      })
    },
    apagar: (id: number, callback: (notFound: boolean) => void) => {
      const sql = 'DELETE FROM itens WHERE id = ?'
      const params = [id]
      database.run(sql, params, function(_err) {
          callback(this.changes === 0)
      })
    },
}
export default itensRepository