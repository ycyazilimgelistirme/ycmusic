def paginate(query, page:int, per_page:int):
    items = query.limit(per_page).offset((page-1)*per_page).all()
    total = query.count()
    return items, total
