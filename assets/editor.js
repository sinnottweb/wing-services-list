
(function(blocks, element, components, blockEditor){

const el = element.createElement;
const TextControl = components.TextControl;
const TextareaControl = components.TextareaControl;
const Button = components.Button;
const MediaUpload = blockEditor.MediaUpload;
const useBlockProps = blockEditor.useBlockProps;
const InspectorControls = blockEditor.InspectorControls;
const PanelBody = components.PanelBody;
const RangeControl = components.RangeControl;
const TabPanel = components.TabPanel;

blocks.registerBlockType('wing/services-list',{
    title:'Wing Services List',
    icon:'grid-view',
    category:'widgets',
    supports: {
        align: ['wide', 'full']
    },

    attributes:{
        align: { type: 'string', default: 'full' },
        heading:{type:'string',default:'Our Services'},
        subheading:{type:'string',default:'What we do'},
        paddingTopDesktop: { type: 'string', default: '60px' },
        paddingBottomDesktop: { type: 'string', default: '60px' },
        paddingLeftDesktop: { type: 'string', default: '0px' },
        paddingRightDesktop: { type: 'string', default: '0px' },
        paddingTopTablet: { type: 'string', default: '' },
        paddingBottomTablet: { type: 'string', default: '' },
        paddingLeftTablet: { type: 'string', default: '' },
        paddingRightTablet: { type: 'string', default: '' },
        paddingTopMobile: { type: 'string', default: '' },
        paddingBottomMobile: { type: 'string', default: '' },
        paddingLeftMobile: { type: 'string', default: '' },
        paddingRightMobile: { type: 'string', default: '' },
        columns: { type: 'number', default: 3 },
        services:{type:'array',default:[
            {title:'Service One',description:'Description', imageUrl: ''},
            {title:'Service Two',description:'Description', imageUrl: ''},
            {title:'Service Three',description:'Description', imageUrl: ''}
        ]}
    },

    edit:function(props){

        const attrs = props.attributes;

        function updateService(index,key,value){
            const services = attrs.services.map(function(service, idx) {
                if (idx === index) {
                    var newService = Object.assign({}, service);
                    newService[key] = value;
                    return newService;
                }
                return service;
            });
            props.setAttributes({services: services});
        }

        function addService(){
            props.setAttributes({
                services:[...attrs.services,{
                    title:'New Service',
                    description:'Description',
                    imageUrl: ''
                }]
            });
        }

        const customStyles = {};
        if (attrs.paddingTopDesktop) customStyles['--wing-padding-top-desktop'] = attrs.paddingTopDesktop;
        if (attrs.paddingBottomDesktop) customStyles['--wing-padding-bottom-desktop'] = attrs.paddingBottomDesktop;
        if (attrs.paddingLeftDesktop) customStyles['--wing-padding-left-desktop'] = attrs.paddingLeftDesktop;
        if (attrs.paddingRightDesktop) customStyles['--wing-padding-right-desktop'] = attrs.paddingRightDesktop;
        if (attrs.paddingTopTablet) customStyles['--wing-padding-top-tablet'] = attrs.paddingTopTablet;
        if (attrs.paddingBottomTablet) customStyles['--wing-padding-bottom-tablet'] = attrs.paddingBottomTablet;
        if (attrs.paddingLeftTablet) customStyles['--wing-padding-left-tablet'] = attrs.paddingLeftTablet;
        if (attrs.paddingRightTablet) customStyles['--wing-padding-right-tablet'] = attrs.paddingRightTablet;
        if (attrs.paddingTopMobile) customStyles['--wing-padding-top-mobile'] = attrs.paddingTopMobile;
        if (attrs.paddingBottomMobile) customStyles['--wing-padding-bottom-mobile'] = attrs.paddingBottomMobile;
        if (attrs.paddingLeftMobile) customStyles['--wing-padding-left-mobile'] = attrs.paddingLeftMobile;
        if (attrs.paddingRightMobile) customStyles['--wing-padding-right-mobile'] = attrs.paddingRightMobile;

        const blockProps = useBlockProps ? useBlockProps({ 
            className: 'wing-services-edit-wrapper',
            style: customStyles
        }) : { 
            className: 'wing-services-edit-wrapper',
            style: customStyles
        };

        return el('div', blockProps,
            el(InspectorControls, {},
                el(PanelBody, { title: 'Grid Settings', initialOpen: true },
                    el(RangeControl, {
                        label: 'Columns',
                        value: attrs.columns,
                        onChange: (v) => props.setAttributes({ columns: v }),
                        min: 2,
                        max: 4,
                        step: 1
                    })
                ),
                el(PanelBody, { title: 'Spacing Settings', initialOpen: true },
                    el(TabPanel, {
                        className: 'wing-services-tabs',
                        activeClass: 'active-tab',
                        tabs: [
                            { name: 'desktop', title: 'Desktop', className: 'tab-desktop' },
                            { name: 'tablet', title: 'Tablet', className: 'tab-tablet' },
                            { name: 'mobile', title: 'Mobile', className: 'tab-mobile' }
                        ]
                    }, function(tab) {
                        if (tab.name === 'desktop') {
                            return el('div', { style: { marginTop: '15px' } },
                                el(TextControl, {
                                    label: 'Padding Top',
                                    value: attrs.paddingTopDesktop,
                                    onChange: (v) => props.setAttributes({ paddingTopDesktop: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Bottom',
                                    value: attrs.paddingBottomDesktop,
                                    onChange: (v) => props.setAttributes({ paddingBottomDesktop: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Left',
                                    value: attrs.paddingLeftDesktop,
                                    onChange: (v) => props.setAttributes({ paddingLeftDesktop: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Right',
                                    value: attrs.paddingRightDesktop,
                                    onChange: (v) => props.setAttributes({ paddingRightDesktop: v })
                                })
                            );
                        } else if (tab.name === 'tablet') {
                            return el('div', { style: { marginTop: '15px' } },
                                el(TextControl, {
                                    label: 'Padding Top',
                                    value: attrs.paddingTopTablet,
                                    onChange: (v) => props.setAttributes({ paddingTopTablet: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Bottom',
                                    value: attrs.paddingBottomTablet,
                                    onChange: (v) => props.setAttributes({ paddingBottomTablet: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Left',
                                    value: attrs.paddingLeftTablet,
                                    onChange: (v) => props.setAttributes({ paddingLeftTablet: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Right',
                                    value: attrs.paddingRightTablet,
                                    onChange: (v) => props.setAttributes({ paddingRightTablet: v })
                                })
                            );
                        } else if (tab.name === 'mobile') {
                            return el('div', { style: { marginTop: '15px' } },
                                el(TextControl, {
                                    label: 'Padding Top',
                                    value: attrs.paddingTopMobile,
                                    onChange: (v) => props.setAttributes({ paddingTopMobile: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Bottom',
                                    value: attrs.paddingBottomMobile,
                                    onChange: (v) => props.setAttributes({ paddingBottomMobile: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Left',
                                    value: attrs.paddingLeftMobile,
                                    onChange: (v) => props.setAttributes({ paddingLeftMobile: v })
                                }),
                                el(TextControl, {
                                    label: 'Padding Right',
                                    value: attrs.paddingRightMobile,
                                    onChange: (v) => props.setAttributes({ paddingRightMobile: v })
                                })
                            );
                        }
                    })
                )
            ),
            el('div', { className: 'wing-services-editor-controls', style: { padding: '20px', background: '#f0f0f0', marginBottom: '20px' } },
                el('h3', {}, 'Wing Services List Settings'),
                el(TextControl,{
                    label:'Heading',
                    value:attrs.heading,
                    onChange:(v)=>props.setAttributes({heading:v})
                }),

                el(TextControl,{
                    label:'Subheading',
                    value:attrs.subheading,
                    onChange:(v)=>props.setAttributes({subheading:v})
                }),

                attrs.services.map((service,index)=>
                    el('div',{
                        style:{
                            border:'1px solid #ddd',
                            padding:'15px',
                            marginBottom:'15px',
                            background: '#fff',
                            borderRadius: '4px'
                        },
                        key:index
                    },
                        el('h4', { style: { marginTop: 0 } }, 'Service ' + (index + 1)),
                        el(MediaUpload, {
                            onSelect: (media) => updateService(index, 'imageUrl', media.url),
                            type: 'image',
                            value: service.imageUrl,
                            render: function(obj) {
                                return el(Button, {
                                    onClick: obj.open,
                                    isSecondary: true,
                                    style: { marginBottom: '10px' }
                                }, service.imageUrl ? 'Change Image' : 'Select Image')
                            }
                        }),
                        service.imageUrl && el('div', { style: { marginBottom: '10px' } },
                            el('img', { src: service.imageUrl, style: { maxWidth: '100px', height: 'auto', borderRadius: '4px' } })
                        ),

                        el(TextControl,{
                            label:'Title',
                            value:service.title,
                            onChange:(v)=>updateService(index,'title',v)
                        }),

                        el(TextareaControl,{
                            label:'Description',
                            value:service.description,
                            onChange:(v)=>updateService(index,'description',v)
                        }),

                        el(Button,{
                            isDestructive:true,
                            onClick:()=>{
                                const services=[...attrs.services];
                                services.splice(index,1);
                                props.setAttributes({services});
                            }
                        },'Remove Service')
                    )
                ),

                el(Button,{isPrimary:true,onClick:addService},'Add Service')
            )
        );
    },

    save:function(props){

        const attrs = props.attributes;
        const customStyles = {};
        if (attrs.paddingTopDesktop) customStyles['--wing-padding-top-desktop'] = attrs.paddingTopDesktop;
        if (attrs.paddingBottomDesktop) customStyles['--wing-padding-bottom-desktop'] = attrs.paddingBottomDesktop;
        if (attrs.paddingLeftDesktop) customStyles['--wing-padding-left-desktop'] = attrs.paddingLeftDesktop;
        if (attrs.paddingRightDesktop) customStyles['--wing-padding-right-desktop'] = attrs.paddingRightDesktop;
        if (attrs.paddingTopTablet) customStyles['--wing-padding-top-tablet'] = attrs.paddingTopTablet;
        if (attrs.paddingBottomTablet) customStyles['--wing-padding-bottom-tablet'] = attrs.paddingBottomTablet;
        if (attrs.paddingLeftTablet) customStyles['--wing-padding-left-tablet'] = attrs.paddingLeftTablet;
        if (attrs.paddingRightTablet) customStyles['--wing-padding-right-tablet'] = attrs.paddingRightTablet;
        if (attrs.paddingTopMobile) customStyles['--wing-padding-top-mobile'] = attrs.paddingTopMobile;
        if (attrs.paddingBottomMobile) customStyles['--wing-padding-bottom-mobile'] = attrs.paddingBottomMobile;
        if (attrs.paddingLeftMobile) customStyles['--wing-padding-left-mobile'] = attrs.paddingLeftMobile;
        if (attrs.paddingRightMobile) customStyles['--wing-padding-right-mobile'] = attrs.paddingRightMobile;
        const blockProps = useBlockProps ? useBlockProps.save({ 
            className: 'wing-services',
            style: customStyles
        }) : { 
            className: 'wing-services',
            style: customStyles
        };

        return el('section', blockProps,
            el('div', { className: 'wing-services-container' },
                attrs.heading ? el('h2', { className: 'wing-services-heading' }, attrs.heading) : null,
                attrs.subheading ? el('p', { className: 'wing-services-subheading' }, attrs.subheading) : null,
                el('div',{className:'wing-services-grid columns-' + (attrs.columns || 3)},
                    attrs.services.map((service,index)=>
                        el('article',{className:'wing-service-card',key:index},
                            service.imageUrl ? el('img', { src: service.imageUrl, className: 'wing-service-image', alt: service.title }) : el('div', { className: 'wing-service-image-placeholder' }),
                            el('div', { className: 'wing-service-content' },
                                el('h3',{className: 'wing-service-title'},service.title),
                                el('p',{className: 'wing-service-description'},service.description)
                            )
                        )
                    )
                )
            )
        );
    }
});

})(window.wp.blocks,window.wp.element,window.wp.components,window.wp.blockEditor);
