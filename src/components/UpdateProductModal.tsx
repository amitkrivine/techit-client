import { FunctionComponent } from "react";
import { Modal } from "react-bootstrap";
import UpdateProduct from "./UpdateProduct";

interface UpdateProductModalProps {
    show: boolean;
    onHide: Function;
    productId: string;
}
 
const UpdateProductModal: FunctionComponent<UpdateProductModalProps> = ({show, onHide, productId}) => {
    return (<>
        <Modal
            show={show}
            onHide={() => onHide()}
            size="lg"
            aria-labelledby="contained-modal-title-vcenter"
            centered
            >
            <Modal.Header closeButton>
                <Modal.Title id="contained-modal-title-vcenter">
                UPDATE PRODUCT
                </Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <UpdateProduct productId={productId} onHide={onHide}/>
            </Modal.Body>
        </Modal>
    </>);
}
 
export default UpdateProductModal;