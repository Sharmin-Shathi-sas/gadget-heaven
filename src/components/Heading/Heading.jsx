import PropTypes from 'prop-types';

const Heading = ({title, subtitle}) => {
    return (
        <div>
            <h1 className="text-3xl font-bold">{title}</h1>
            <p className="py-6 text-sm">{subtitle}</p>
        </div>
    );
};

Heading.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired
};

export default Heading;