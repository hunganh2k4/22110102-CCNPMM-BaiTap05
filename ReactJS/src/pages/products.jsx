import React, { useEffect, useState, useCallback } from 'react';
import { List, Card, Spin, Empty, Pagination } from 'antd';
import { getProductsApi } from '../util/api';

const ProductsPage = () => {
    const [loading, setLoading] = useState(false);
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(9);
    const [total, setTotal] = useState(0);

    const fetchProducts = useCallback(async (p = page, limit = pageSize) => {
        try {
            setLoading(true);
            setError(null);

            const res = await getProductsApi({ page: p, limit });

            if (res?.EC === 0) {
                setProducts(res.data || []);
                setTotal(res.pagination?.totalItems || res.data?.length || 0);
                setPage(res.pagination?.currentPage || p);
                setPageSize(res.pagination?.limit || limit);
            } else {
                setProducts([]);
                setTotal(0);
            }
        } catch (err) {
            console.error(err);
            setError("Không thể lấy danh sách sản phẩm");
        } finally {
            setLoading(false);
        }
    }, [page, pageSize]);

    useEffect(() => {
        fetchProducts(page, pageSize);
    }, [fetchProducts, page, pageSize]);

    const onPageChange = (p, size) => {
        setPage(p);
        setPageSize(size);
    };

    if (loading) {
        return (
            <div style={{ padding: 20, textAlign: "center" }}>
                <Spin size="large" />
            </div>
        );
    }

    if (error) {
        return <div style={{ padding: 20 }}>{error}</div>;
    }

    return (
        <div style={{ padding: 20 }}>
            <h2>Danh sách sản phẩm</h2>

            {products.length === 0 ? (
                <Empty description="Chưa có sản phẩm" />
            ) : (
                <>
                    <List
                        grid={{ gutter: 16, column: 3 }}
                        dataSource={products}
                        renderItem={item => (
                            <List.Item>
                                <Card
                                    hoverable
                                    title={item.name}
                                    cover={
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            style={{
                                                height: 220,
                                                width: "100%",
                                                objectFit: "cover",
                                            }}
                                        />
                                    }
                                >
                                    <p><strong>Giá:</strong> {item.price}</p>
                                    <p><strong>Danh mục:</strong> {item.category}</p>
                                    <p><strong>Số lượng:</strong> {item.stock}</p>
                                    <p>{item.description}</p>
                                </Card>
                            </List.Item>
                        )}
                    />

                    {/* Pagination giữa toàn màn hình */}
                    <div
                        style={{
                            width: "100vw",
                            display: "flex",
                            justifyContent: "center",
                            marginTop: 20,
                            marginLeft: "calc(-50vw + 50%)"
                        }}
                    >
                        <Pagination
                            current={page}
                            pageSize={pageSize}
                            total={total}
                            showSizeChanger
                            pageSizeOptions={[6, 9, 12, 24]}
                            onChange={onPageChange}
                        />
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductsPage;
