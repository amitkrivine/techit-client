import { FunctionComponent } from "react";
import { Button, Modal } from "react-bootstrap";
import { deleteProduct } from "../services/productsService";

interface DeleteProductModalProps {
    show: boolean;
    onHide: Function;
    productId: string;
}
 
const DeleteProductModal: FunctionComponent<DeleteProductModalProps> = ({show, onHide, productId}) => {
    return (<>
        <Modal show={show} onHide={() => onHide()}>
            <Modal.Header closeButton>
                <Modal.Title>DELETE PRODUCT</Modal.Title>
            </Modal.Header>
            <Modal.Body>Are you sure?</Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={() => onHide()}>
                    Cancel
                </Button>
                <Button variant="danger" onClick={() => {
                    deleteProduct(productId)
                        .then(() => {
                            onHide();
                        })
                        .catch((error) => console.log(error)) ;
                    onHide();
                    }}>
                    Delete
                </Button>
            </Modal.Footer>
        </Modal>
    </>);
}
 
export default DeleteProductModal;