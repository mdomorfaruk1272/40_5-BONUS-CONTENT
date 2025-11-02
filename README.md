# 40_5-2 handle multiple data loading style and nested data access

## <h1>{randomUser.name?.first}</h1> -> means if randomUser.name is not undefined then first will execute.
## <h1>{randomUser.name && randomUser.name.first}</h1> -> means if randomUser.name is not undefined then right side will execute.