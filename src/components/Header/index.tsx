import { useSelector } from 'react-redux'
import { RootState } from '../../redux/store'
import * as S from './styles'
import { Produto } from '../../App'
import cesta from '../../assets/cesta.png'

const Header = () => {
  const favoritos = useSelector((state: RootState) => state.favoritos.itens)
  const itensNoCarrinho = useSelector(
    (state: RootState) => state.carrinho.itens
  )

  const valorTotal = itensNoCarrinho.reduce(
    (acc: number, item: Produto) => acc + item.preco,
    0
  )

  return (
    <S.Header>
      <h1>EBAC Sports</h1>
      <div>
        <span>{favoritos.length} favoritos</span>
        <img src={cesta} alt="cesta" />
        <span>
          {itensNoCarrinho.length} itens, valor total: {valorTotal}
        </span>
      </div>
    </S.Header>
  )
}

export default Header
