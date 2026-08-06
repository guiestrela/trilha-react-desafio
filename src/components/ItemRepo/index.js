import React from 'react'

import { ItemContainer } from './styles';

function ItemRepo({repo, handleRemoveRepo}) {

  const handleRemove = (e) => {
    e.preventDefault();
    e.stopPropagation();
    handleRemoveRepo(repo.id)
  }

  const handleOpenRepo = (e) => {
    e.stopPropagation();
  }

  return (
    <ItemContainer>
        <h3>{repo.name}</h3>
        <p>{repo.full_name}</p>
        <a href={repo.html_url} rel="noreferrer" target="_blank" onClick={handleOpenRepo}>Ver repositório</a><br />
        <a href="#" onClick={handleRemove} rel="noreferrer" className="remover">Remover</a>
        <hr />
    </ItemContainer>
  )
}

export default ItemRepo;
