import React from 'react';
import ReactDOM from 'react-dom';
import Todo from './Todo';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function ReactApp() {
    return (
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card">
                        <div className="card-header">Component</div>

                        <div className="card-body">APP</div>

                        <Todo/>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default ReactApp;

if (document.getElementById('reactapp')) {
    ReactDOM.render(<ReactApp />, document.getElementById('reactapp'));
}
