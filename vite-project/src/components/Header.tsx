type Props = {}
import List from './List'

export default function Header({ }: Props) {
    return (
        <div>
            <h1>Doggos</h1>
            <List Item1="Susi" Item2="Bello" Item3="Luna" />
        </div>
    )
}