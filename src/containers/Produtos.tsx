import ProdutoComponent from '../components/Produto'
import { useGetProdutosQuery } from '../Services/api'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../redux/store'
import { adicionarAoCarrinho } from '../redux/carrinhoSlice'
import { favoritar } from '../redux/favoritosSlice'
import * as S from './styles'

const ProdutosComponent = () => {
  const dispatch = useDispatch()
  const { data: produtos, isLoading, isError } = useGetProdutosQuery()
  const favoritos = useSelector((state: RootState) => state.favoritos.itens)

  if (isLoading) {
    return <h2>Carregando...</h2>
  }

  if (isError) {
    return <h2>Ocorreu um erro ao carregar os produtos.</h2>
  }

  if (!produtos) {
    return <h2>Nenhum produto encontrado.</h2>
  }

  return (
    <S.Produtos>
      {produtos.map((produto) => (
        <ProdutoComponent
          key={produto.id}
          produto={produto}
          estaNosFavoritos={favoritos.some((f) => f.id === produto.id)}
          aoComprar={() => dispatch(adicionarAoCarrinho(produto))}
          favoritar={() => dispatch(favoritar(produto))}
        />
      ))}
    </S.Produtos>
  )
}

export default ProdutosComponent
